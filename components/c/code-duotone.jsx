import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/e/eeg2a8buy.css';
import '../../css/k/kfz6bsbkb.css';
import '../../css/d/dcocu9gdi.css';
import '../../css/e/ejpdmbcea.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="eeg2a8buy"/><path class="kfz6bsbkb"/></g><path class="dcocu9gdi"/><path class="ejpdmbcea"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:code-duotone",
	});
}

export default Component;
