import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hn_k653ni.css';
import '../../css/t/tvdqjlbqa.css';
import '../../css/t/to83m3b4m.css';
import '../../css/r/r1cyetbht.css';
import '../../css/w/whb412bvg.css';
import '../../css/m/m3796wbep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="hn_k653ni"/><path class="tvdqjlbqa"/><path class="to83m3b4m"/><path class="r1cyetbht"/><path class="whb412bvg"/><path class="m3796wbep"/></g>`,
		"fallback": "matita:locate-off",
	});
}

export default Component;
