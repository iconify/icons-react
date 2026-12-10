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
		"content": `<style>.wj5godcwd {
  fill: currentColor;
  d: path("M4.5 11a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m3.491-8.932a2 2 0 0 1 2.402 1.095l.66 1.471c.439.975.208 2.12-.574 2.85l-1.043.974c-.187.177-.047.866.633 2.044c.65 1.125 1.172 1.614 1.398 1.582l.053-.01l2.05-.627a1.5 1.5 0 0 1 1.656.557l1.356 1.88a2 2 0 0 1-.246 2.622l-.543.514a3.5 3.5 0 0 1-3.715.705q-1.113-.45-2.15-1.34q.072-.434.073-.885q-.001-.219-.02-.434q1.2 1.22 2.471 1.731a2.5 2.5 0 0 0 2.653-.503l.543-.514a1 1 0 0 0 .123-1.312l-1.356-1.88a.5.5 0 0 0-.552-.185l-2.088.637l-.124.026c-.83.126-1.602-.599-2.448-2.064c-.9-1.558-1.12-2.641-.451-3.274l1.046-.975a1.5 1.5 0 0 0 .344-1.71l-.662-1.47a1 1 0 0 0-1.2-.548l-.717.216A2.5 2.5 0 0 0 5.81 5.28c-.216 1.5.162 3.266 1.144 5.298a5.5 5.5 0 0 0-1.3-.456C4.89 8.28 4.608 6.619 4.82 5.137a3.5 3.5 0 0 1 2.454-2.853zm-.638 12.078a.5.5 0 0 0-.707 0L4.5 16.293l-2.146-2.147a.5.5 0 0 0-.708.707l2.5 2.5a.5.5 0 0 0 .707 0l2.5-2.5a.5.5 0 0 0 0-.707");
}
</style><path class="wj5godcwd"/>`,
		"fallback": "fluent:call-chevron-down-circle-20-regular",
	});
}

export default Component;
