"use client";
import React from 'react';
import { Tabs, Collapse, Typography } from 'antd';

const { TabPane } = Tabs;
const { Panel } = Collapse;
const { Paragraph } = Typography;

const HelpContent = () => (
  <Collapse accordion defaultActiveKey={['1', '2']} style={{ backgroundColor: '#87CEEB' }}>
    <Panel header="FAQ 1" key="1">
      <Paragraph style={{ color: '#000080' }}>
        This is the answer to FAQ 1. You can customize this text to match your actual content.
      </Paragraph>
    </Panel>
    <Panel header="FAQ 2" key="2">
      <Paragraph style={{ color: '#000080' }}>
        This is the answer to FAQ 2. Feel free to expand with more details or links.
      </Paragraph>
    </Panel>
  </Collapse>
);

function TabsCollapsePage() {
  return (
    <Tabs defaultActiveKey="1" centered>
      <TabPane tab="Profile" key="1">
        <Paragraph>Profile content goes here.</Paragraph>
      </TabPane>
      <TabPane tab="Settings" key="2">
        <Paragraph>Settings content goes here.</Paragraph>
      </TabPane>
      <TabPane tab="Help" key="3">
        <HelpContent />
      </TabPane>
    </Tabs>
  );
};

export default TabsCollapsePage;

