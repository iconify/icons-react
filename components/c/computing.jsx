import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/l/ljjmi8bvu.css';
import '../../css/e/e8j6ixbtn.css';
import '../../css/b/bcriw5pib.css';
import '../../css/m/mfoy6xb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="ljjmi8bvu"/><path class="e8j6ixbtn"/><path class="bcriw5pib"/><path class="mfoy6xb9u"/></g>`,
		"fallback": "fmicon:computing",
	});
}

export default Component;
