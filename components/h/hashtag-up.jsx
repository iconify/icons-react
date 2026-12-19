import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ei9h-8byc.css';
import '../../css/f/fygqze98m.css';
import '../../css/i/i92bqzb6m.css';
import '../../css/m/m3wlm7b-i.css';
import '../../css/k/kwmzg1bsq.css';
import '../../css/y/y6rijx18f.css';
import '../../css/e/edzd0nq7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ei9h-8byc"/><path class="fygqze98m"/><path class="i92bqzb6m"/><path class="m3wlm7b-i"/><path class="kwmzg1bsq"/><path class="y6rijx18f"/><path class="edzd0nq7a"/></g>`,
		"fallback": "fmicon:hashtag-up",
	});
}

export default Component;
