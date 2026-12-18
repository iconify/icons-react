import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwe-9d8rn.css';
import '../../css/r/rhrzzab6d.css';
import '../../css/i/izwkmwk6s.css';
import '../../css/s/sf-tabcou.css';
import '../../css/d/d4fpfhb9c.css';
import '../../css/u/uu8a-rbou.css';
import '../../css/w/w14mf1bul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="mwe-9d8rn"/><circle class="rhrzzab6d"/><circle class="izwkmwk6s"/><path class="sf-tabcou"/><path class="d4fpfhb9c"/><path class="uu8a-rbou"/><path class="w14mf1bul"/></g>`,
		"fallback": "nodo:chart-cycle",
	});
}

export default Component;
