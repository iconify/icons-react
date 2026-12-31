import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rq8y_n2ue.css';
import '../../css/v/vkor8ccry.css';
import '../../css/g/ge9sfxb1i.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rq8y_n2ue"/><path class="vkor8ccry"/><path class="ge9sfxb1i"/>`,
		"fallback": "material-icon-theme:js-beautify",
	});
}

export default Component;
