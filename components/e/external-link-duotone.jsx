import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gtsw2bcft.css';
import '../../css/q/qtj-xccdg.css';
import '../../css/m/m-emjzb3u.css';
import '../../css/u/u8jkq5bxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gtsw2bcft"/><path class="qtj-xccdg"/><path class="m-emjzb3u"/><path class="u8jkq5bxd"/></g>`,
		"fallback": "kineticons:external-link-duotone",
	});
}

export default Component;
