import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/le210ygqa.css';
import '../../css/h/hzjsb0bhp.css';
import '../../css/c/cdq6uyb3f.css';
import '../../css/n/nbsvcpq2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="le210ygqa"/><path class="hzjsb0bhp"/><path class="cdq6uyb3f"/><path class="nbsvcpq2r"/></g>`,
		"fallback": "kubai-line:gamepad",
	});
}

export default Component;
