import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/dlkjbfb3o.css';
import '../../css/k/kqwo-2k7z.css';
import '../../css/e/euy2js3kj.css';
import '../../css/p/pgfl-9dsx.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGoHr39ccs" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dlkjbfb3o"/></mask></defs><g mask="url(#SVGoHr39ccs)" transform="translate(-.664 -.664)scale(1.083)"><path class="kqwo-2k7z"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="euy2js3kj"/><path transform="translate(-.664 -.664)scale(1.083)" class="pgfl-9dsx"/></g>`,
		"fallback": "kubai-duotone:bell-ring",
	});
}

export default Component;
