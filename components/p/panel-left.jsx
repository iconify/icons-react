import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/h9gv2zdnd.css';
import '../../css/c/cfcs-yjdb.css';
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
		"content": `<g class="dkv48acbf"><path class="h9gv2zdnd"/><path class="cfcs-yjdb wm-shine"/><path class="lg-8n1num wm-k"/><path class="e_twje2zk wm-a"/></g>`,
		"fallback": "withicons-kawaii:panel-left",
	});
}

export default Component;
