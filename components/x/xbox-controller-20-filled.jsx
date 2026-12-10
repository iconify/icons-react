import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.sp-mrjbck {
  fill: currentColor;
  d: path("M12.957 3.503q.206.006.409.045l1.021.194l.148.032a2.64 2.64 0 0 1 1.705 1.352c1.269 2.474 2.217 4.486 2.588 6.196c.379 1.749.164 3.23-.923 4.581c-.714.886-1.97.715-2.632-.031a238 238 0 0 1-1.897-2.176a2 2 0 0 0-1.52-.696H8.143a2.01 2.01 0 0 0-1.52.696c-.64.742-1.31 1.513-1.895 2.173c-.662.746-1.918.919-2.632.032c-1.087-1.35-1.302-2.832-.923-4.58c.371-1.71 1.32-3.722 2.588-6.196A2.64 2.64 0 0 1 5.614 3.74l1.021-.193a2.36 2.36 0 0 1 1.5.186l.023.012c.323.163.663.255 1 .255h1.434c.34 0 .686-.094 1.013-.261q.027-.015.055-.028c.274-.138.568-.203.856-.21q.226-.005.44.002M10 6.25a.75.75 0 1 0 0 1.5a.75.75 0 0 0 0-1.5");
}
</style><path class="sp-mrjbck"/>`,
		"fallback": "fluent:xbox-controller-20-filled",
	});
}

export default Component;
