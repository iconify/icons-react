import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/juaejabdt.css';
import '../../css/x/x3yk0tb9f.css';
import '../../css/r/r0lclwt8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="juaejabdt"/><path class="x3yk0tb9f"/><path class="r0lclwt8z"/>`,
		"fallback": "pikaicons:nft-duo-solid",
	});
}

export default Component;
