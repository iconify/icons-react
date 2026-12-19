import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/ffx0jxbhm.css';
import '../../css/g/g2bloyjig.css';
import '../../css/i/inqglbcui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="ffx0jxbhm"/><path class="g2bloyjig"/><path class="inqglbcui"/></g>`,
		"fallback": "fmicon:autonio-niox",
	});
}

export default Component;
