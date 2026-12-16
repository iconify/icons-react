import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k-hofmb3q.css';
import '../../css/i/i93vkj6_n.css';
import '../../css/l/lh5r7tb7u.css';
import '../../css/m/mp4hzfbqe.css';
import '../../css/o/o5af70bza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k-hofmb3q wm-k"/><path class="i93vkj6_n wm-k"/><path class="lh5r7tb7u wm-k"/><path class="mp4hzfbqe wm-k"/><path class="o5af70bza wm-k"/>`,
		"fallback": "withicons-bauhaus:beef",
	});
}

export default Component;
