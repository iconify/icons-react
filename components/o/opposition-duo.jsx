import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/orxg1kb6h.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uitvwjb5m.css';
import '../../css/z/zdb8tm4pi.css';
import '../../css/p/ppjxvky7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="orxg1kb6h secondary"/><g class="dt0cm9dhy primary"><path class="uitvwjb5m"/><path class="zdb8tm4pi"/><path class="ppjxvky7w"/></g>`,
		"fallback": "iconaut:opposition-duo",
	});
}

export default Component;
