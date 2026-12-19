import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/l/ljjmi8bvu.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/w/wcn347bcf.css';
import '../../css/i/iy9volb6b.css';
import '../../css/f/fq2_sabag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="ljjmi8bvu"/><g class="fj-6xh4wb"><path class="wcn347bcf"/><path class="iy9volb6b"/></g><path class="fq2_sabag"/></g>`,
		"fallback": "fmicon:computing-twotone",
	});
}

export default Component;
