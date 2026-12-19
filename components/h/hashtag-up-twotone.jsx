import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ei9h-8byc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/fygqze98m.css';
import '../../css/i/i92bqzb6m.css';
import '../../css/v/vir6y2gxb.css';
import '../../css/v/vqlvbr6pv.css';
import '../../css/k/k1s84pb_i.css';
import '../../css/e/edzd0nq7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ei9h-8byc"/><g class="n52mgrb1s"><path class="fygqze98m"/><path class="i92bqzb6m"/></g><g class="n52mgrb1s"><path class="vir6y2gxb"/><path class="vqlvbr6pv"/><path class="k1s84pb_i"/><path class="edzd0nq7a"/></g></g>`,
		"fallback": "fmicon:hashtag-up-twotone",
	});
}

export default Component;
