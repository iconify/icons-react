import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y_9su_a4w.css';
import '../../css/c/cp75sqb6p.css';
import '../../css/j/jd70-wbzh.css';
import '../../css/t/tylv9rptk.css';
import '../../css/s/slm-2rs1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-shadow y_9su_a4w"/><path class="cp75sqb6p wm-k"/><path class="jd70-wbzh wm-k"/><path class="tylv9rptk wm-a"/><path class="slm-2rs1e wm-a"/>`,
		"fallback": "withicons-pastel:text-quote",
	});
}

export default Component;
