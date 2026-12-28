import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hivyiobii.css';
import '../../css/b/bk0ffll6i.css';
import '../../css/k/k1el0dv6q.css';
import '../../css/t/tlcwxh30o.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hivyiobii"/><path class="bk0ffll6i"/><path class="k1el0dv6q"/><path class="tlcwxh30o"/>`,
		"fallback": "flag:bs-4x3",
	});
}

export default Component;
