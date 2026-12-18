import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eonupub7l.css';
import '../../css/m/mlb7lr0ml.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eonupub7l"/><path class="mlb7lr0ml"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:bill",
	});
}

export default Component;
