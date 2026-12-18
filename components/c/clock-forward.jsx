import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i7iwaxteo.css';
import '../../css/i/iaauwdbgr.css';
import '../../css/z/zyte5etaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="i7iwaxteo"/><path class="iaauwdbgr"/><path class="zyte5etaf"/></g>`,
		"fallback": "nodo:clock-forward",
	});
}

export default Component;
