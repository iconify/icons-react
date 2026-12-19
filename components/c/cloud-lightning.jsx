import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gd3lfnb9j.css';
import '../../css/k/kiun1kz0k.css';
import '../../css/q/q-4956bdg.css';
import '../../css/a/alge5sw6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="gd3lfnb9j"/><path class="kiun1kz0k"/><path class="q-4956bdg"/><path class="alge5sw6a"/></g>`,
		"fallback": "fmicon:cloud-lightning",
	});
}

export default Component;
