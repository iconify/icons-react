import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eonupub7l.css';
import '../../css/d/d4shaab4x.css';
import '../../css/g/giz7zcbvw.css';
import '../../css/f/fye8cd28g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eonupub7l"/><path class="d4shaab4x"/><path class="giz7zcbvw"/><path class="fye8cd28g"/></g>`,
		"fallback": "biskit:futures",
	});
}

export default Component;
