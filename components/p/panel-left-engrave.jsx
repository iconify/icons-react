import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j28mambxy.css';
import '../../css/g/gtbzyi_st.css';
import '../../css/h/h_hq5-bep.css';
import '../../css/l/lg-8n1num.css';
import '../../css/e/e_twje2zk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="j28mambxy wm-k"/><path class="gtbzyi_st wm-a"/><path class="h_hq5-bep wm-shadow"/><path class="lg-8n1num wm-k"/><path class="e_twje2zk wm-a"/></g>`,
		"fallback": "withicons:panel-left-engrave",
	});
}

export default Component;
