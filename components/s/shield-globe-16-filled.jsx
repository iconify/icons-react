import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b_iod2bir {
  fill: currentColor;
  d: path("M8.005 15h-.01L8 14.999zm-.29-13.91c.17-.12.4-.12.57 0c2.366 1.655 5.24 2.058 5.284 2.06c.25.03.431.25.431.5V8c0 5.058-5.61 6.9-5.854 6.98C8.097 15 8.048 15 8 15s-.097 0-.146-.019C7.611 14.9 2 13.058 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06M8 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7m.484 4c-.034.581-.127 1.088-.252 1.463a1.7 1.7 0 0 1-.232.486a1.7 1.7 0 0 1-.232-.486c-.125-.375-.218-.882-.252-1.463zm-1.97 0a7 7 0 0 0 .276 1.687A2.5 2.5 0 0 1 5.55 8.5zm3.936 0a2.5 2.5 0 0 1-1.241 1.687A7 7 0 0 0 9.485 8.5zM6.79 5.812A7 7 0 0 0 6.515 7.5H5.55a2.5 2.5 0 0 1 1.24-1.688M8 5.55c.07.09.153.249.232.487c.125.375.218.882.252 1.463h-.968c.034-.58.127-1.088.252-1.463c.079-.238.162-.397.232-.487m1.209.262c.63.35 1.094.96 1.241 1.688h-.965a7 7 0 0 0-.276-1.688");
}
</style><path class="b_iod2bir"/>`,
		"fallback": "fluent:shield-globe-16-filled",
	});
}

export default Component;
