import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ekis3tbxk.css';
import '../../css/z/z35cegb6u.css';
import '../../css/j/jfoy63bxk.css';
import '../../css/j/jbz_wibbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ekis3tbxk"/><path class="z35cegb6u"/></g><path class="jfoy63bxk"/><path class="jbz_wibbo"/></g>`,
		"fallback": "fmicon:record-circle-duotone",
	});
}

export default Component;
