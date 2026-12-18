import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m6v238bsl.css';
import '../../css/p/pdl47bc4f.css';
import '../../css/b/be0w_g53a.css';
import '../../css/m/m3jlvdbwj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m6v238bsl"/><path class="pdl47bc4f"/><path class="be0w_g53a"/><path class="m3jlvdbwj"/>`,
		"fallback": "pikaicons:share-01-duo-solid",
	});
}

export default Component;
