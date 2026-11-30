import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x64w0obso.css';
import '../../css/l/lnr7lqbcg.css';
import '../../css/s/stdfjj3wr.css';
import '../../css/n/n4drtnbcu.css';
import '../../css/n/n50_7sbat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x64w0obso"/><path class="lnr7lqbcg"/><path class="stdfjj3wr"/><path class="n4drtnbcu"/><path class="n50_7sbat"/></g>`,
		"fallback": "kineticons:align-objects-center",
	});
}

export default Component;
