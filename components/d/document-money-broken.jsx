import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/e/eonupub7l.css';
import '../../css/m/mlb7lr0ml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="eonupub7l"/><path class="mlb7lr0ml"/></g>`,
		"fallback": "fmicon:document-money-broken",
	});
}

export default Component;
