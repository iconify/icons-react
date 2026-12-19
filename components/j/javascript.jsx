import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k2h2gzjnd.css';
import '../../css/b/bedqqkban.css';
import '../../css/a/awxh355-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="k2h2gzjnd"/><path class="bedqqkban"/><path class="awxh355-c"/></g>`,
		"fallback": "fmicon:javascript",
	});
}

export default Component;
