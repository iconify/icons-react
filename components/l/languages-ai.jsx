import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sbrb3mb7e.css';
import '../../css/d/drfrn3cgd.css';
import '../../css/f/fdvdg68rv.css';
import '../../css/g/gpdgphb0r.css';
import '../../css/l/l9wiy9b7d.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sbrb3mb7e"/><path class="drfrn3cgd"/><path class="fdvdg68rv"/><path class="gpdgphb0r"/><path class="l9wiy9b7d"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:languages-ai",
	});
}

export default Component;
