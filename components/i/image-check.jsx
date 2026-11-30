import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nry8ibu7h.css';
import '../../css/e/egm1q9bet.css';
import '../../css/c/cjeufchxw.css';
import '../../css/t/tfe341b8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nry8ibu7h"/><path class="egm1q9bet"/><path class="cjeufchxw"/><path class="tfe341b8a"/></g>`,
		"fallback": "kubai-line:image-check",
	});
}

export default Component;
