import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/n/n-tm3mbps.css';
import '../../css/a/a67_cn3fi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifmfo8sqo"/><path class="n-tm3mbps"/><path class="a67_cn3fi"/></g>`,
		"fallback": "nodo:chat-forward",
	});
}

export default Component;
