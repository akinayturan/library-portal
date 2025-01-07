import React from 'react';
import {Menu, MenuGroup, Sidebar} from 'react-admin-base-falcon';
import {FormattedMessage} from "react-intl";
import {ACCOUNTANT, ADMIN, MANAGER, useCheckRole} from "./providers/UserProvider";

export const SuperMenuItems = [
    {
        title: 'LIBS',
        icon: 'fas fa-books',
        to: '/lib',
    },
    {
        title: 'BOOKS',
        icon: 'fas fa-book',
        to: '/book',
    },
    {
        title: 'USERS',
        icon: 'fas fa-users',
        role: ADMIN | MANAGER | ACCOUNTANT,
        children: [
            {
                title: 'USER',
                to: '/user',
                icon: 'fas fa-users',
            },
            {
                title: 'PROFILE',
                to: '/profile',
                icon: 'fas fa-user',
            },
        ]
    },
    {
        title: 'ADMIN',
        icon: 'fas fa-chart-column',
        role: ADMIN,
        children: [
            {
                title: 'LANGUAGE',
                to: '/language',
                icon: 'fas fa-language',
            },
            {
                title: 'MAIL_TEMPLATE',
                to: '/mail-template',
                icon: 'fas fa-envelope',
            },
        ],
    },

];

export default function MenuSidebar() {
    const hasRole = useCheckRole();

    return (
        <Sidebar>
            {/* Iterate over the SuperMenuItems and create TranslatedMenuGroups */}
            {SuperMenuItems
                .filter(menuItem => !menuItem.role || hasRole(menuItem.role))
                .map((menuGroup, index) => {
                    if (menuGroup.children) {
                        return (
                            <TranslatedMenuGroup key={index} title={menuGroup.title} icon={menuGroup.icon}>
                                {menuGroup.children
                                    .filter(menuItem => !menuItem.role || hasRole(menuItem.role))

                                    .map((menuItem, subIndex) => (
                                        <TranslatedMenu key={subIndex} title={menuItem.title} to={menuItem.to} icon={menuItem.icon}/>
                                    ))}
                            </TranslatedMenuGroup>
                        );
                    } else {
                        return <TranslatedMenu title={menuGroup.title} icon={menuGroup.icon} to={menuGroup.to}/>
                    }
                })}
        </Sidebar>
    );
}

function TranslatedMenu({title, subtitle, ...props}) {
    return <Menu
        {...props}
        title={<FormattedMessage id={title}/>}
        subtitle={subtitle && <FormattedMessage id={subtitle}/>}
    />
}

function TranslatedMenuGroup({title, subtitle, ...props}) {
    return <MenuGroup
        {...props}
        title={<FormattedMessage id={title}/>}
        subtitle={subtitle && <FormattedMessage id={subtitle}/>}
    />
}
