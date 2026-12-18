import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0f8pibug.css';
import '../../css/p/pcj4glb3f.css';
import '../../css/h/humaj0b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u0f8pibug"/><path class="pcj4glb3f"/><path class="humaj0b5w"/></g>`,
		"fallback": "biskit:refresh-2",
	});
}

export default Component;
