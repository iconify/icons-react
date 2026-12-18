import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v02vmkbow.css';
import '../../css/d/dqrstqb4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v02vmkbow"/><path class="dqrstqb4u"/></g>`,
		"fallback": "nodo:goose",
	});
}

export default Component;
