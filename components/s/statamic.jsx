import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x9fq2rb_a.css';
import '../../css/f/fk9pm9y9u.css';
import '../../css/z/zkxp1j4hp.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x9fq2rb_a"/><path class="fk9pm9y9u"/><path class="zkxp1j4hp"/>`,
		"fallback": "devicon:statamic",
	});
}

export default Component;
