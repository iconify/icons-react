import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pmcq1g6ca.css';
import '../../css/m/m04oqhbcs.css';
import '../../css/s/sn1i92b6g.css';
import '../../css/i/i9ha-mbfx.css';
import '../../css/q/qklki_dki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pmcq1g6ca"/><path class="m04oqhbcs"/></g><path class="sn1i92b6g"/><path class="i9ha-mbfx"/><path class="qklki_dki"/></g>`,
		"fallback": "fmicon:teacher-duotone",
	});
}

export default Component;
