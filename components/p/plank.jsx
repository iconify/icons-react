import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hnv9gbb9i.css';
import '../../css/x/x8gwvd7nj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="hnv9gbb9i"/><path class="x8gwvd7nj"/></g>`,
		"fallback": "nodo:plank",
	});
}

export default Component;
