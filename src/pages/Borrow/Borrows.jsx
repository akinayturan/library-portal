import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import { Col, FormGroup, Label, Row } from 'reactstrap';
import {Breadcrumb} from 'react-admin-base-tabler';
import BorrowEntity from "./BorrowEntity.jsx";
import {FormattedMessage} from "react-intl";
import {BookLabel, BookSelect, MemberLabel, MemberSelect} from '../../components/Selects.jsx';
import ActiveFilterButton from '../../components/ActiveFilterButton.jsx';
import { useFetch } from 'react-admin-base';
import { useCustomDefParams, useFilterParam } from '../../components/useFilterParam.jsx';
import { useSearchParams } from 'react-router-dom';

export function MemberFilter(props) {
    const [memberId, setMemberId] = useFilterParam('memberId');
    const [member] = useFetch(memberId && ('/member/' + memberId));

    return <MemberSelect
        value={member}
        onChange={a => setMemberId(a && a.id)}
        {...props}
    />;
}

export function BookFilter(props) {
    const [bookId, setBookId] = useFilterParam('bookId');
    const [book] = useFetch(bookId && ('/book/' + bookId));

    return <BookSelect
        value={book}
        onChange={a => setBookId(a && a.id)}
        {...props}
    />;
}

export default function Borrows() {
  const [searchParams] = useSearchParams();

  const defParams = useCustomDefParams({
      sort: 'id',
      desc: true,
      enabled: true
  }, () => ({
      member_id: searchParams.get('memberId'),
      book_id: searchParams.get('bookId'),
  }), [searchParams]);

    return <Breadcrumb
        title={<FormattedMessage id="BORROWS"/>}
        data={
            [
                {
                    href: '/borrow',
                    name: <FormattedMessage id="BORROWS"/>
                }
            ]
        }
    >
        <Row>
          <Col>
            <FormGroup>
              <Label><FormattedMessage id="BOOK_FILTER" /></Label>
              <BookFilter />
            </FormGroup>
          </Col>
          <Col>
            <FormGroup>
              <Label><FormattedMessage id="MEMBER_FILTER" /></Label>
              <MemberFilter />
            </FormGroup>
          </Col>
        </Row>
        <CRUD url="/borrow" Component={BorrowEntity} defaultParams={defParams}>
            <thead>
              <tr>
                <IdColumn/>
                <Column sort="book.name"><FormattedMessage id="BOOK_NAME"/></Column>
                <Column sort="member.name"><FormattedMessage id="MEMBER_NAME"/></Column>
                <Column sort="start"><FormattedMessage id="BORROW_START"/></Column>
                <Column sort="end"><FormattedMessage id="BORROW_END"/></Column>
                <ActionsColumn/>
              </tr>
            </thead>
            <RowRenderer
                render={row => <tr key={row.id}>
                    <td className="min text-center">{row.id}</td>
                    <td><BookLabel row={row.book} /></td>
                    <td><MemberLabel row={row.member} /></td>
                    <td>{row.start}</td>
                    <td>{row.end || '-'}</td>
                    <CRUDActions
                        id={row.id}
                        edit
                        del={"/borrow/" + row.id}
                    />
                </tr>}
            />
            <>
              <Col>
                <ActiveFilterButton />
              </Col>
                <ExcelExportButton
                    name="Libs"
                    params={{
                        sort: 'id',
                        desc: false
                    }}
                    header={[
                        "ID",
                        "Creation Date"
                    ]}
                    map={row => [
                        row.id,
                        new Date(row.created_at)
                    ]}
                    size={undefined} extra={undefined}
                />
            </>
        </CRUD>
    </Breadcrumb>;
}
