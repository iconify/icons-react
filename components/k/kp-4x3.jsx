import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mv96rqb6c.css';
import '../../css/x/x1uj7nbcg.css';
import '../../css/h/hjjyot6ak.css';
import '../../css/h/h88wzskax.css';
import '../../css/e/e1dd9tb0b.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mv96rqb6c"/><path class="x1uj7nbcg"/><path class="hjjyot6ak"/><circle class="h88wzskax"/><path class="e1dd9tb0b"/>`,
		"fallback": "flag:kp-4x3",
	});
}

export default Component;
