import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/acwlcsu8f.css';
import '../../css/b/b-0m2qb2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="acwlcsu8f"/><path class="b-0m2qb2p"/></g></g>`,
		"fallback": "fmicon:arrow-up-3-twotone",
	});
}

export default Component;
