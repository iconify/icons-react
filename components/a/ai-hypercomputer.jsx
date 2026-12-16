import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mjhx_yb_c.css';
import '../../css/w/wh5lkab0i.css';
import '../../css/d/dtqrgfgex.css';
import '../../css/f/fm9smcbzf.css';
import '../../css/k/koesabz1w.css';
import '../../css/z/z8s9mzb9f.css';
import '../../css/i/i7fw_8y6h.css';
import '../../css/o/obhqquivf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mjhx_yb_c"/><path class="wh5lkab0i"/><path class="dtqrgfgex"/><path class="fm9smcbzf"/><path class="koesabz1w"/><path class="z8s9mzb9f"/><path class="i7fw_8y6h"/><path class="obhqquivf"/>`,
		"fallback": "gcp:ai-hypercomputer",
	});
}

export default Component;
