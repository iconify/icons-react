import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wdptm8grc.css';
import '../../css/a/apokosb3f.css';
import '../../css/k/kco8n2b0o.css';
import '../../css/x/xcoxr1bib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wdptm8grc"/><path class="apokosb3f"/><path class="kco8n2b0o"/><path class="xcoxr1bib"/></g>`,
		"fallback": "fmicon:align-top-broken",
	});
}

export default Component;
