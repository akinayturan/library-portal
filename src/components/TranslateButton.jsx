import {useCallback, useState} from "react";
import {useAuth, useFetch} from "react-admin-base";
import {Button} from 'reactstrap';

export default function TranslateButton({ sourceId, targetId, type = "html", disabled = false, values, onChange }) {
  const [ api ] = useAuth();
  const [ language ] = useFetch('/language/' + sourceId);
  const [ targetLanguage ] = useFetch('/language/' + targetId);
  const [ loading, setLoading ] = useState(false);

  const translate = useCallback(async function() {
    const keys = Object.keys(values);

    setLoading(true);
    try {
      const response = await api.tokenized.post('/translate', {
        language_ids: [sourceId, targetId],
        entities: Object.entries(values)
          .map(([key, value], index) => ({
            id: index,
            type,
            translations: {
              [language.language_code]: value
            }
          }))
      });

      onChange(response.data.reduce((a, b) => ({ ...a, [keys[b.id]]: b.translations[targetLanguage.language_code] }), {}));
    } finally {
      setLoading(false);
    }
  }, [ language, targetLanguage, api, values, onChange, sourceId, targetId, type ]);

  return <Button type="button" color="primary" outline onClick={translate} disabled={!values || loading || disabled}>
    <i className={loading ? "fa fa-spin fa-spinner me-1" : "fa fa-language me-1"} />
    Translate
  </Button>
}
