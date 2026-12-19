import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n9vm5tbsi.css';
import '../../css/g/ga-9-6bes.css';
import '../../css/o/oxhs_p4zw.css';
import '../../css/h/h78l9yg7f.css';
import '../../css/q/q9b3n1ktm.css';
import '../../css/d/djul8m-pv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n9vm5tbsi"/><path class="ga-9-6bes"/><path class="oxhs_p4zw"/><path class="h78l9yg7f"/><path class="q9b3n1ktm"/><path class="djul8m-pv"/></g>`,
		"fallback": "fmicon:document-text-broken",
	});
}

export default Component;
