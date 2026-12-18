import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/h/hivyh0t-u.css';
import '../../css/f/ff5ht5bvc.css';
import '../../css/y/y8xriei7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifmfo8sqo"/><circle class="hivyh0t-u"/><circle class="ff5ht5bvc"/><path class="y8xriei7a"/></g>`,
		"fallback": "nodo:chat-smile",
	});
}

export default Component;
