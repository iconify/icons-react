import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aprocdq5f.css';
import '../../css/o/ozbl8eboz.css';
import '../../css/c/cgiev783w.css';
import '../../css/o/om3yp8_ls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aprocdq5f"/><path class="ozbl8eboz"/><path class="cgiev783w"/><path class="om3yp8_ls"/></g>`,
		"fallback": "kubai-line:road",
	});
}

export default Component;
