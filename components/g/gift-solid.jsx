import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aib362b3g.css';
import '../../css/t/twijcfbbu.css';
import '../../css/q/q7w01z_om.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aib362b3g"/><path class="twijcfbbu"/><path class="q7w01z_om"/>`,
		"fallback": "pikaicons:gift-solid",
	});
}

export default Component;
