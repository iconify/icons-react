import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x97d_pm6a.css';
import '../../css/v/v0y5kot4t.css';
import '../../css/h/hmf-efbym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x97d_pm6a"/><path class="v0y5kot4t"/><path class="hmf-efbym"/></g>`,
		"fallback": "nodo:oasis",
	});
}

export default Component;
