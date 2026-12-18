import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-cr8_bsa.css';
import '../../css/e/e073v668f.css';
import '../../css/i/ilno6gtlt.css';
import '../../css/g/go6zf2bml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t-cr8_bsa"/><circle class="e073v668f"/><circle class="ilno6gtlt"/><path class="go6zf2bml"/><line x1="4.51" x2="4.53" y1="15.5" y2="14.75"/><line x1="4.78" x2="4.93" y1="12.26" y2="11.52"/><line x1="5.74" x2="6.13" y1="9.16" y2="8.53"/><line x1="19.49" x2="19.47" y1="15.5" y2="14.75"/><line x1="19.22" x2="19.07" y1="12.26" y2="11.52"/><line x1="18.26" x2="17.87" y1="9.16" y2="8.53"/></g>`,
		"fallback": "nodo:layover",
	});
}

export default Component;
