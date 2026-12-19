import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c3wxhjd4l.css';
import '../../css/c/c4vw-q_cy.css';
import '../../css/h/htp186gwb.css';
import '../../css/o/osvyombjx.css';
import '../../css/q/qszkj6xft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c3wxhjd4l"/><path class="c4vw-q_cy"/><path class="htp186gwb"/><path class="osvyombjx"/><path class="qszkj6xft"/></g>`,
		"fallback": "fmicon:microscope-twotone",
	});
}

export default Component;
