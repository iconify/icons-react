import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtv-cmxuc.css';
import '../../css/z/z_pmqpftd.css';
import '../../css/a/afhjqfces.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jtv-cmxuc"/><path class="z_pmqpftd"/><path class="afhjqfces"/></g>`,
		"fallback": "fmicon:search-zoom-out",
	});
}

export default Component;
