import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c3xl8bcpw.css';
import '../../css/y/y329_ml9u.css';
import '../../css/b/be695bcig.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c3xl8bcpw"/><path class="y329_ml9u"/></g><path class="be695bcig"/></g>`,
		"fallback": "fmicon:arrow-right-duotone",
	});
}

export default Component;
