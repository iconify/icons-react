import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/x/xf1xszbqg.css';
import '../../css/n/n5e2brirz.css';
import '../../css/z/zii8cqbqj.css';
import '../../css/h/hjbo-kbde.css';
import '../../css/q/qkpq3seui.css';
import '../../css/x/x-3iriuxd.css';
import '../../css/r/rf_lmlb4g.css';
import '../../css/m/mdtaedl-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="xf1xszbqg"/><path class="n5e2brirz"/></g><path class="zii8cqbqj"/><path class="hjbo-kbde"/><path class="qkpq3seui"/><path class="x-3iriuxd"/><path class="rf_lmlb4g"/><path class="mdtaedl-e"/></g>`,
		"fallback": "fmicon:smallcaps-duotone",
	});
}

export default Component;
