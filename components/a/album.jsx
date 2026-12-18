import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vj93ej3kp.css';
import '../../css/f/f7gp9nb7f.css';
import '../../css/m/m6nrngbto.css';
import '../../css/e/ezp9jgbgg.css';
import '../../css/y/y4xf2db5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vj93ej3kp"/><path class="f7gp9nb7f"/><path class="m6nrngbto"/><path class="ezp9jgbgg"/><path class="y4xf2db5a"/></g>`,
		"fallback": "biskit:album",
	});
}

export default Component;
