import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ui-wq0bgj.css';
import '../../css/a/a8835xb0o.css';
import '../../css/e/eddgvcctn.css';
import '../../css/g/gge_gxbei.css';
import '../../css/s/s-zai9bjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ui-wq0bgj"/><path class="a8835xb0o"/></g><path class="eddgvcctn"/><path class="gge_gxbei"/><path class="s-zai9bjh"/></g>`,
		"fallback": "fmicon:save-2-duotone",
	});
}

export default Component;
