import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.lvg1kcbkr {
  fill: currentColor;
  d: path("M16 6v5.236a1 1 0 0 1-.072.372c-.108.448-.34.855-.636 1.206c-.435.514-1.003.902-1.602 1.202c-1.422.711-3.112.984-4.69.984a12.3 12.3 0 0 1-2.542-.257c-.855-.181-1.696-.46-2.458-.892V16c0 .536.798 1.024 1.204 1.227a7 7 0 0 0 1.667.559c1.42.3 3.005.291 4.418-.035c.598-.139 1.189-.336 1.724-.639a.997.997 0 0 1 1.363.375a1 1 0 0 1-.375 1.363C12.529 19.686 10.675 20 9 20c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6M4 11c0 .536.798 1.024 1.204 1.227c2.068 1.033 5.524 1.033 7.592 0c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522V8.851c-2.712 1.537-7.288 1.537-10 0Zm15 4v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="lvg1kcbkr"/>`,
		"fallback": "coolicons:database-warning-corner-fill-sharp",
	});
}

export default Component;
