import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zp83llt-s.css';
import '../../css/e/euqaobc4b.css';
import '../../css/a/awu_edbah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zp83llt-s"/><path class="euqaobc4b"/><path class="awu_edbah"/></g>`,
		"fallback": "vadivam:package-pen",
	});
}

export default Component;
