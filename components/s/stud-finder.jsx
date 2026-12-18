import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfxbqpbok.css';
import '../../css/a/afkqqpodz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tfxbqpbok"/><path class="afkqqpodz"/></g>`,
		"fallback": "nodo:stud-finder",
	});
}

export default Component;
