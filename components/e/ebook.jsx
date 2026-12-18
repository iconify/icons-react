import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y39lupb1i.css';
import '../../css/k/karw7ebsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y39lupb1i"/><path class="karw7ebsh"/><line x1="12" x2="12" y1="9" y2="15.5"/><line x1="10.5" x2="13.5" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:ebook",
	});
}

export default Component;
