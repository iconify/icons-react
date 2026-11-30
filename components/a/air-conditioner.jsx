import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x6n1ez30c.css';
import '../../css/n/nni2hbnkt.css';
import '../../css/h/hbeb1tmre.css';
import '../../css/o/om3yp8_ls.css';
import '../../css/j/jkev-h2at.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x6n1ez30c"/><path class="nni2hbnkt"/><path class="hbeb1tmre"/><path class="om3yp8_ls"/><path class="jkev-h2at"/></g>`,
		"fallback": "kubai-line:air-conditioner",
	});
}

export default Component;
